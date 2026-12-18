import { useState, useRef, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import "./App.css";
import { defineElement } from "@lordicon/element";

defineElement();

const API = "/api";

const inputClass =
  "w-full rounded-full border border-pink-700 px-4 py-2 outline-none focus:ring-2 focus:ring-pink-500";

const ICONS =
  "https://cdn.jsdelivr.net/gh/lordicondev/ui-components@main/shared/public/icons/";

const iconSize = { width: "20px", height: "20px" };
const empty = { first: "", second: "", third: "" };
const jsonHeaders = { "Content-Type": "application/json" };

function CopyButton({ text }) {
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy"
      title="Copy"
      className="cursor-pointer"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="9" y="9" width="12" height="12" rx="2" />
        <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
      </svg>
    </button>
  );
}

function App() {
  const [values, setValues] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [list, setList] = useState([]);

  const passwordRef = useRef(null);
  const lineRef = useRef(null);

  // Page khulte hi MongoDB se passwords lao
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then(setList)
      .catch(() => alert("Server se connect nahi ho paya. node server.js chal raha hai?"));
  }, []);

  const togglePassword = () => {
    const hidden = passwordRef.current.type === "password";
    passwordRef.current.type = hidden ? "text" : "password";
    lineRef.current.style.display = hidden ? "none" : "inline";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!values.first || !values.second || !values.third) {
      alert("All are reqiure to save your password.");
      return;
    }

    try {
      if (editId) {
        const res = await fetch(`${API}/${editId}`, {
          method: "PUT",
          headers: jsonHeaders,
          body: JSON.stringify(values),
        });
        const updated = await res.json();
        setList(list.map((i) => (i._id === editId ? updated : i)));
      } else {
        const res = await fetch(API, {
          method: "POST",
          headers: jsonHeaders,
          body: JSON.stringify(values),
        });
        const saved = await res.json();
        setList([...list, saved]);
      }
      setValues(empty);
      setEditId(null);
    } catch (err) {
      console.error(err)
      alert("Save nahi ho paya. Server chal raha hai?" +err.message);
    }
  };

  const handleEdit = (item) => {
    setValues({ first: item.first, second: item.second, third: item.third });
    setEditId(item._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;

    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      setList(list.filter((i) => i._id !== id));
      if (id === editId) {
        setValues(empty);
        setEditId(null);
      }
    } catch {
      alert("Delete nahi ho paya. Server chal raha hai?");
    }
  };

  return (
    <>
      <Navbar />

      <div className="absolute inset-0 -z-10 h-full w-full bg-pink-50"></div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-bold text-center text-2xl">
          <span className="text-pink-500">&lt;</span>PassOP
          <span className="text-pink-500">/&gt;</span>
        </h1>
        <p className="text-center">your own password manager</p>

        <form onSubmit={handleSave} className="flex flex-col gap-6 mt-8">
          <input
            type="text"
            name="first"
            value={values.first}
            onChange={handleChange}
            placeholder="Website url"
            className={inputClass}
          />

          <div className="flex gap-6">
            <input
              type="text"
              name="second"
              value={values.second}
              onChange={handleChange}
              placeholder="Username"
              className={inputClass}
            />

            <div className="relative w-72">
              <input
                ref={passwordRef}
                type="password"
                name="third"
                value={values.third}
                onChange={handleChange}
                placeholder="Password"
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={togglePassword}
                aria-label="Show or hide password"
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                  <line ref={lineRef} x1="4" y1="4" x2="20" y2="20" />
                </svg>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="self-center flex items-center gap-2 px-5 py-1 font-black rounded-full border-2 border-pink-500 bg-pink-300 cursor-pointer"
          >
            <lord-icon
              src={ICONS + "system-outline-400-bookmark.json"}
              trigger="hover"
              style={iconSize}
            ></lord-icon>
            {editId ? "Update" : "Save"}
          </button>
        </form>

        <h2 className="font-black text-2xl mt-10 mb-4">Your Passwords</h2>

        {list.length === 0 ? (
          <p>No password is now.</p>
        ) : (
          <table className="w-full text-center">
            <thead className="bg-pink-500">
              <tr>
                <th className="py-2">Site</th>
                <th>Username</th>
                <th>Password</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="bg-pink-300">
              {list.map((item) => (
                <tr key={item._id} className="border-t border-white">
                  <td className="py-2">
                    <div className="flex justify-center items-center gap-2">
                      {item.first}
                      <CopyButton text={item.first} />
                    </div>
                  </td>
                  <td>
                    <div className="flex justify-center items-center gap-2">
                      {item.second}
                      <CopyButton text={item.second} />
                    </div>
                  </td>
                  <td>
                    <div className="flex justify-center items-center gap-2">
                      {"•".repeat(item.third.length)}
                      <CopyButton text={item.third} />
                    </div>
                  </td>
                  <td>
                    <div className="flex justify-center gap-3">
                      <button
                        type="button"
                        aria-label="Edit"
                        onClick={() => handleEdit(item)}
                        className="cursor-pointer"
                      >
                        <lord-icon
                          src={ICONS + "system-outline-35-pencil.json"}
                          trigger="hover"
                          style={iconSize}
                        ></lord-icon>
                      </button>
                      <button
                        type="button"
                        aria-label="Delete"
                        onClick={() => handleDelete(item._id)}
                        className="cursor-pointer"
                      >
                        <lord-icon
                          src={ICONS + "system-outline-185-trash-bin.json"}
                          trigger="hover"
                          style={iconSize}
                        ></lord-icon>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Footer />
    </>
  );
}

export default App;
import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("welcome");
  const [user, setUser] = useState(null);

  return (
    <div style={styles.app}>
      <div style={styles.card}>
        {page === "welcome" && <Welcome setPage={setPage} />}
        {page === "login" && <Login setPage={setPage} setUser={setUser} />}
        {page === "register" && <Register setPage={setPage} setUser={setUser} />}
        {page === "profile" && <Profile user={user} />}
      </div>
    </div>
  );
}

/* ---------------- PAGES ---------------- */

function Welcome({ setPage }) {
  return (
    <>
      <div style={{ height: 280 }} />

      <h1 style={{ color: "#6C2BD9" }}>Welcome to PopX</h1>
      <p style={styles.subtitle}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <button style={styles.primaryBtn} onClick={() => setPage("register")}>
        Create Account
      </button>

      <button style={styles.secondaryBtn} onClick={() => setPage("login")}>
        Already Registered? Login
      </button>
    </>
  );
}

function Login({ setPage, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isValid = email.trim() !== "" && password.trim() !== "";

  function submit() {
    if (!isValid) return;

    // mock successful login
    setUser({
      name: "Marry Doe",
      email
    });

    setPage("profile");
  }

  return (
    <>
      <h1 style={styles.title}>Signin to your PopX account</h1>
      <p style={styles.subtitle}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <LabelInput
        label="Email Address"
        onChange={setEmail}
      />

      <LabelInput
        label="Password"
        type="password"
        onChange={setPassword}
      />

      <button
        style={isValid ? styles.primaryBtn : styles.disabledBtn}
        onClick={submit}
        disabled={!isValid}
        color={isValid ? "#fff" : "#ffeeeeff"}
      >
        Login
      </button>
    </>
  );
}


function Register({ setPage, setUser }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes"
  });

  function update(key, value) {
    setForm({ ...form, [key]: value });
  }

  function submit() {
    if (!form.name || !form.email || !form.password) {
      return alert("Required fields missing");
    }
    setUser(form);
    setPage("profile");
  }

  return (
    <>
      <h1 style={styles.title}>Create your PopX account</h1>

      <LabelInput label="Full Name*" onChange={v => update("name", v)} />
      <LabelInput label="Phone number*" onChange={v => update("phone", v)} />
      <LabelInput label="Email address*" onChange={v => update("email", v)} />
      <LabelInput
        label="Password*"
        type="password"
        onChange={v => update("password", v)}
      />
      <LabelInput label="Company name" onChange={v => update("company", v)} />

      <p style={styles.radioTitle}>Are you an Agency?*</p>
      <div style={styles.radioRow}>
        <Radio
          label="Yes"
          checked={form.agency === "Yes"}
          onClick={() => update("agency", "Yes")}
        />
        <Radio
          label="No"
          checked={form.agency === "No"}
          onClick={() => update("agency", "No")}
        />
      </div>

      <button style={styles.primaryBtn} onClick={submit}>
        Create Account
      </button>
    </>
  );
}

function Profile({ user }) {
  if (!user) return null;

  return (
    <>
      <h1 style={styles.title}>Account Settings</h1>

      <div style={styles.profileRow}>
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          style={styles.avatar}
        />
        <div>
          <strong>{user.name}</strong>
          <p style={{ margin: "4px 0", color: "#666" }}>{user.email}</p>
        </div>
      </div>

      <p style={styles.profileText}>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
        Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
      </p>
    </>
  );
}

/* ---------------- COMPONENTS ---------------- */

function LabelInput({ label, type = "text", onChange }) {
  return (
    <div style={styles.inputWrap}>
      <label style={styles.label}>{label}</label>
      <input
        type={type}
        style={styles.input}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

function Radio({ label, checked, onClick }) {
  return (
    <div onClick={onClick} style={styles.radioItem}>
      <div style={{ ...styles.radioCircle, borderColor: checked ? "#6C2BD9" : "#aaa" }}>
        {checked && <div style={styles.radioDot} />}
      </div>
      {label}
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  app: {
    background: "#f6f6f6",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    paddingTop: 20
  },
  card: {
    width: 360,
    background: "#fff",
    padding: 24,
    borderRadius: 6,
    boxShadow: "0 0 0 1px #eee"
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 8
  },
  subtitle: {
    color: "#777",
    fontSize: 14,
    marginBottom: 24
  },
  primaryBtn: {
    width: "100%",
    padding: 14,
    background: "#6C2BD9",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    marginTop: 12,
    fontWeight: 600
  },
  secondaryBtn: {
    width: "100%",
    padding: 14,
    background: "#D8CBFF",
    border: "none",
    borderRadius: 6,
    marginTop: 12,
    fontWeight: 600
  },
  disabledBtn: {
    width: "100%",
    padding: 14,
    background: "#ddd",
    border: "none",
    borderRadius: 6,
    marginTop: 12
  },
  inputWrap: {
    marginBottom: 16
  },
  label: {
    fontSize: 12,
    color: "#6C2BD9",
    marginBottom: 4,
    display: "block"
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 6,
    border: "1px solid #ccc"
  },
  radioTitle: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 14
  },
  radioRow: {
    display: "flex",
    gap: 20,
    marginBottom: 20
  },
  radioItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    cursor: "pointer"
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: "50%",
    border: "2px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  radioDot: {
    width: 8,
    height: 8,
    background: "#6C2BD9",
    borderRadius: "50%"
  },
  profileRow: {
    display: "flex",
    gap: 12,
    marginTop: 16,
    marginBottom: 16
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: "50%"
  },
  profileText: {
    color: "#666",
    fontSize: 14,
    lineHeight: 1.5
  }
};

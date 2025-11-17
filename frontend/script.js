const apiUrl = "http://localhost:5000/api/contacts";
const form = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const searchInput = document.getElementById("searchInput");
const successPopup = document.getElementById("successPopup");

// Show success popup
function showSuccessPopup() {
  successPopup.classList.add("show");
  setTimeout(() => {
    successPopup.classList.remove("show");
  }, 3000);
}

// ✅ Fetch all contacts
async function fetchContacts() {
  try {
    const res = await fetch(apiUrl);
    const contacts = await res.json();
    displayContacts(contacts);
  } catch (err) {
    console.error("Error fetching contacts:", err);
  }
}

// ✅ Display contacts
function displayContacts(contacts) {
  contactList.innerHTML = "";
  if (contacts.length === 0) {
    contactList.innerHTML = "<p>No contacts found.</p>";
    return;
  }

  contacts.forEach((contact) => {
    const div = document.createElement("div");
    div.className = "contact-card";
    div.innerHTML = `
      <strong>${contact.name}</strong><br>
      📞 ${contact.phone}<br>
      ✉️ ${contact.email}<br>
      🗒️ ${contact.notes || ""}<br><br>
      <button onclick="deleteContact('${contact._id}')">🗑 Delete</button>
    `;
    contactList.appendChild(div);
  });
}

// ✅ Add new contact
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim();
  const notes = form.notes.value.trim();

  if (!name || !phone) {
    alert("Please enter name and phone number.");
    return;
  }

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email, notes }),
    });

    console.log("Response status:", res.status);
    const data = await res.json();
    console.log("Response data:", data);

    if (res.ok) {
      form.reset();
      fetchContacts();
      showSuccessPopup();
    } else {
      alert("Error: " + (data.message || "Failed to add contact"));
    }
  } catch (err) {
    console.error("Error adding contact:", err);
    alert("Error: " + err.message);
  }
});

// ✅ Delete contact
async function deleteContact(id) {
  if (!confirm("Are you sure you want to delete this contact?")) return;
  try {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    fetchContacts();
  } catch (err) {
    console.error("Error deleting contact:", err);
  }
}

// ✅ Search contacts
searchInput.addEventListener("input", async (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const res = await fetch(apiUrl);
  const contacts = await res.json();
  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm) ||
      c.phone.includes(searchTerm) ||
      c.email.toLowerCase().includes(searchTerm)
  );
  displayContacts(filtered);
});

fetchContacts();

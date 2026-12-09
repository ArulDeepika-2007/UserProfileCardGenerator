const MAX_BIO_LENGTH = 300;

const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("nameInput");
const bioInput = document.getElementById("bioInput");
const imageUrlInput = document.getElementById("imageUrlInput");
const bioCounter = document.getElementById("bioCounter");
const generateBtn = document.getElementById("generateBtn");
const statusMessage = document.getElementById("statusMessage");
const profileCardContainer = document.getElementById("profileCardContainer");

const FALLBACK_AVATAR_DATA_URI =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
      '<rect width="120" height="120" fill="#e2e8f0"/>' +
      '<circle cx="60" cy="46" r="22" fill="#94a3b8"/>' +
      '<path d="M24 108c4-20 18-32 36-32s32 12 36 32" fill="#94a3b8"/>' +
    "</svg>"
  );

function updateBioCounter() {
  const length = bioInput.value.length;
  bioCounter.textContent = `${length} / ${MAX_BIO_LENGTH}`;
  bioCounter.classList.toggle(
    "near-limit",
    length >= 250 && length <= MAX_BIO_LENGTH
  );
  bioCounter.classList.toggle("over-limit", length > MAX_BIO_LENGTH);
}

function showStatus(message, type) {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
}

function renderProfileCard(profile) {
  const card = document.createElement("article");
  card.className = "profile-card";

  const banner = document.createElement("div");
  banner.className = "profile-banner";

  const avatarWrapper = document.createElement("div");
  avatarWrapper.className = "profile-avatar-wrapper";

  const avatarImg = document.createElement("img");
  avatarImg.className = "profile-avatar";
  avatarImg.src = profile.image_url;
  avatarImg.alt = `${profile.name}'s profile picture`;

  const body = document.createElement("div");
  body.className = "profile-body";

  const nameHeading = document.createElement("h3");
  nameHeading.className = "profile-name";
  nameHeading.textContent = profile.name;

  const badge = document.createElement("span");
  badge.className = "profile-badge";
  badge.textContent = "Verified Profile";

  const bioParagraph = document.createElement("p");
  bioParagraph.className = "profile-bio";
  bioParagraph.textContent = profile.bio;

  avatarImg.addEventListener("error", () => {
    if (avatarImg.src !== FALLBACK_AVATAR_DATA_URI) {
      avatarImg.src = FALLBACK_AVATAR_DATA_URI;
      const imageNote = document.createElement("p");
      imageNote.className = "image-note";
      imageNote.textContent =
        "The image could not be loaded from the provided URL, so a placeholder avatar is shown.";
      body.appendChild(imageNote);
    }
  });

  avatarWrapper.appendChild(avatarImg);
  body.appendChild(nameHeading);
  body.appendChild(badge);
  body.appendChild(bioParagraph);

  card.appendChild(banner);
  card.appendChild(avatarWrapper);
  card.appendChild(body);

  profileCardContainer.replaceChildren(card);
}

bioInput.addEventListener("input", updateBioCounter);

profileForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";

  const payload = {
    name: nameInput.value,
    bio: bioInput.value,
    image_url: imageUrlInput.value,
  };

  try {
    const response = await fetch("/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    let data;
    try {
      data = await response.json();
    } catch {
      showStatus("Server returned an invalid response.", "error");
      return;
    }

    if (!response.ok) {
      showStatus(data.error || "Please check your input and try again.", "error");
      return;
    }

    renderProfileCard(data.profile);
    showStatus(data.message || "Profile generated successfully!", "success");
  } catch (error) {
    showStatus(
      "Network error: Could not connect to the server. Please make sure the Flask app is running.",
      "error"
    );
  } finally {
    generateBtn.disabled = false;
    generateBtn.textContent = "Generate Profile";
  }
});

updateBioCounter();

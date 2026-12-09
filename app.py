from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

MAX_BIO_LENGTH = 300


@app.route("/", methods=["GET"])
def index():
    """Serve the main User Profile Card Generator page."""
    return render_template("index.html")


@app.route("/profile", methods=["POST"])
def create_profile():
    """Validate incoming profile JSON data and return the validated profile."""
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON request body."}), 400

    raw_name = data.get("name", "")
    raw_bio = data.get("bio", "")
    raw_image_url = data.get("image_url", "")

    name = raw_name.strip() if isinstance(raw_name, str) else ""
    bio = raw_bio.strip() if isinstance(raw_bio, str) else ""
    image_url = raw_image_url.strip() if isinstance(raw_image_url, str) else ""

    if not name:
        return jsonify({"error": "Name is required."}), 400

    if not bio:
        return jsonify({"error": "Bio is required."}), 400

    if len(bio) > MAX_BIO_LENGTH:
        return (
            jsonify(
                {
                    "error": f"Bio must not exceed {MAX_BIO_LENGTH} characters (currently {len(bio)})."
                }
            ),
            400,
        )

    if not image_url:
        return jsonify({"error": "Image URL is required."}), 400

    if not image_url.startswith("https://"):
        return jsonify({"error": "Image URL must start with https://."}), 400

    return (
        jsonify(
            {
                "message": "Profile generated successfully!",
                "profile": {
                    "name": name,
                    "bio": bio,
                    "image_url": image_url,
                },
            }
        ),
        200,
    )


if __name__ == "__main__":
    app.run(debug=True)

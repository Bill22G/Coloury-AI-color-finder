# Coloury — Smart Color Palette Generator 🎨

Coloury is a modern, responsive web application designed for designers, developers, and color enthusiasts. It leverages AI and smart algorithms to help users discover, create, and extract beautiful color palettes effortlessly.

## 🚀 Features

### 1. AI Color Search
Find the perfect colors by typing moods, descriptions, or concepts (e.g., "sunset in Santorini", "dark forest", "calm ocean"). The AI understands the context and returns matching color swatches.

### 2. Photo Color Extraction
Upload any image (JPG, PNG) and the built-in AI k-means clustering algorithm will automatically extract the 7 most dominant and harmonious colors from the photo.

### 3. Smart Palette Generator
Enter a single base color or HEX code to instantly generate a complete harmonious palette, including:
- Complementary & Split Complementary
- Triadic & Analogous
- Brightness & Saturation variations

### 4. Random Color Inspiration
Get instant inspiration with a random color generator. Explore over 200+ curated colors in the database with one click.

### 5. AI Reference (Advanced)
A dedicated mode where the AI acts as a color assistant, providing reference palettes based on specific logical tags and sophisticated prompts.

### 6. Usage Token System 🪙
To ensure stable performance, the AI features include a persistent token system:
- **15 Tokens per day.**
- Tokens only reset once they are exhausted and a new day begins.
- Tokens carry over if not used, rewarding efficient usage.

## 📱 Responsive & Multilingual
- **Fully Responsive:** Optimized for desktop, tablet, and mobile devices with a clean, functional hamburger menu.
- **Bilingual Support:** Easily switch between **Indonesian** and **English** with the built-in language toggle.

## 🛠 Tech Stack
- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Backend/API:** Node.js (Vercel Serverless Functions)
- **AI Model:** Hugging Face Inference API (`Qwen2.5-72B-Instruct`)
- **Styling:** Custom "Bold Theme" with hard shadows, high contrast, and vibrant aesthetics.

## ⚙️ Installation & Deployment

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/coloury.git
   ```

2. **Environment Variables:**
   Create a `.env` file in the root directory and add your Hugging Face API key:
   ```env
   HF_TOKEN=your_hugging_face_token_here
   ```

3. **Local Development:**
   Install the Vercel CLI and run:
   ```bash
   vercel dev
   ```

4. **Deployment:**
   Push to GitHub and connect to [Vercel](https://vercel.com). Remember to set the `HF_TOKEN` in the Vercel Dashboard environment variables.

---
Created by **BillG**

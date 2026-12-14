# salah-eddin-alrayess

## Final Project Enhancement

### Enhancements Implemented

Path B: Two Medium enhancements.

- Markdown Support
- Search

### Video Demonstration

https://drive.google.com/file/d/1xwM4euTrCuTAeJWA1033ZvLIFioN-ZFM/view?usp=share_link

### Features Added

- Markdown headings, bold, italics, links, lists, tables, and code blocks.
- Live previews in the create and edit forms.
- Consistent formatting between previews and saved posts.
- Plain-text excerpts on post cards.
- Raw HTML displayed as text.
- Case-insensitive search across post titles and bodies.
- A 300-millisecond typing delay before searching.
- Literal matching for regular-expression punctuation.
- A Clear button and an empty-results message.
- Search controls remain visible while results load.
- Outdated search responses are ignored.

### Technical Implementation

- `client/src/components/MarkdownContent.jsx` provides the shared Markdown renderer.
- `client/src/components/MarkdownContent.css` styles formatted content.
- `client/src/components/PostForm.jsx` displays the live preview.
- `client/src/components/PostCard.jsx` creates plain-text excerpts.
- `client/src/pages/PostDetail.jsx` displays formatted posts.
- `server.js` accepts an optional `search` parameter on `GET /api/posts`.
- `client/src/services/api.js` sends the search parameter.
- `client/src/pages/Home.jsx` handles search input, debouncing, results, loading, and errors.
- The corresponding CSS files style the preview and search controls.

The main challenges were removing table syntax from excerpts, keeping search controls visible during loading, and preventing older requests from replacing newer results. These were addressed with additional excerpt cleanup, conditional rendering inside the results area, and effect cleanup.

### New Dependencies

- `react-markdown`: Renders Markdown in React.
- `remark-gfm`: Adds tables and other GitHub-flavored Markdown features.
- `remove-markdown`: Removes formatting from post-card excerpts.

### Setup Instructions

Requirements: Node.js, npm, and a MongoDB database.

1. Install backend dependencies from the project root:

   ```bash
   npm install
   ```

2. Install frontend dependencies:

   ```bash
   npm install --prefix client
   ```

3. Create a `.env` file in the project root:

   ```dotenv
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_random_secret
   ```

4. For MongoDB Atlas, add your current connection IP address to the project's IP Access List.

5. Start the backend from the project root:

   ```bash
   npm run server
   ```

6. Start the frontend in a second terminal at the project root:

   ```bash
   npm --prefix client run dev
   ```

7. Open http://localhost:5173/. The backend runs on port 3000.
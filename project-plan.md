# Final Project Plan

## Milestone 1: Plan

Path: B - Two Medium enhancements

### Enhancement: Markdown Support

What the user will see: Users will write posts with Markdown headings, bold and italic text, lists, links, tables, and code blocks. The create and edit forms will show a formatted preview, and the post page will display the same formatting. Post cards will show readable plain-text excerpts.

Back-end changes: None. Markdown will remain plain text in the existing Post body field.

Front-end changes: Update client/src/pages/PostDetail.jsx to render Markdown. Update client/src/components/PostForm.jsx to show a preview while creating or editing a post. Update client/src/components/PostCard.jsx to remove Markdown formatting from the excerpt before applying the existing 150-character limit. Update the corresponding CSS files for headings, lists, tables, links, and code blocks. Follow the existing component and CSS structure.

New packages: react-markdown and remark-gfm for rendering, and remove-markdown for plain-text post-card excerpts. No raw-HTML plugin or optional syntax-highlighting package is planned.

What I will test:

- Headings, bold, italic, links, and ordered and unordered lists display correctly.
- Tables display correctly, and code blocks use a monospace font.
- The form preview matches the saved post page for the same body.
- Both create and edit forms show the preview, and saved formatting survives a refresh.
- HTML and script text entered in a post do not execute or become active HTML.
- Post-card excerpts remain readable and do not display Markdown formatting symbols.

### Enhancement: Search

What the user will see: The home page will have a search box and a clear button. Results will update shortly after the user stops typing and match text in post titles or bodies regardless of capitalization. An empty result will show a message, and clearing the search will restore all posts.

Back-end changes: Update the existing GET /api/posts route in server.js to accept an optional search query parameter. Escape regular-expression special characters and use a case-insensitive MongoDB query with $or across title and body. Return all posts when the search is empty or missing. Preserve the current response array, author population, and sorting. No model changes or separate search route are planned.

Front-end changes: Update client/src/pages/Home.jsx with controlled search state, a clear button, and a 300-millisecond debounce. Keep the search box visible while loading and show loading, error, and empty-result messages in the results area. Update getPosts in client/src/services/api.js to send the search parameter. Prevent outdated requests from replacing newer results. Add styles in Home.css.

New packages: None. Use React hooks and the existing Axios service.

What I will test:

- Results update after typing pauses instead of sending a request for each keystroke.
- Search finds matching titles and matching bodies, regardless of capitalization.
- Searching for a period matches a literal period, and searching for an asterisk does not cause an error or match everything.
- Clearing the search shows all posts again.
- A search without matches shows an explanatory message.
- The search box stays visible and usable while results load.
- Rapid typing does not allow an older request to overwrite the latest results.
- Visitors and logged-in users both receive search results.

### Task List

1. Review the current blog, check the existing uncommitted Home.jsx change, and verify the original features - Project week 1.
2. Finish project-plan.md, commit and push it on final-project, and submit Milestone 1 - Project week 1.
3. Install the Markdown packages and implement formatted post display, form preview, and plain-text excerpts with CSS - Project week 2.
4. Test Markdown support and commit the completed changes - Project week 2.
5. Add and test the search query in the existing posts API, then commit it - Project week 2.
6. Add the search box, debounce, request handling, and result states, then test and commit them - Project week 3.
7. Add Milestone 2 progress with task statuses, working features, commit messages, problems, and remaining work. Update AI Usage, push, and submit Milestone 2 - Project week 3.
8. Run both enhancement checklists and retest registration, login, logout, post creation, editing, deletion, and ownership restrictions. Fix failures and record final test results - Project week 4.
9. Update README with features, implementation, dependencies, setup, and the video link. Record a 1-3 minute narrated demonstration showing both enhancements and one code section - Project week 4.
10. Update AI Usage, commit and push the final work, merge final-project into main, and submit the repository URL and video link - Project week 4.

### Questions or Risks

- The current branch contains an existing Home.jsx modification. Review its Git diff before changing that file and preserve relevant work.
- Markdown previews and saved posts need consistent rendering. Use the same rendering configuration and compare them in the browser. Keep raw HTML disabled.
- Search punctuation needs literal matching. Verify the escaping against the package documentation and test punctuation through the API and browser.
- Delayed requests might display outdated results. Use request cleanup or a latest-request check, then test rapid typing.
- Changes to Home.jsx and getPosts might affect existing features. Keep the response format compatible and retest the original blog workflows.
- Confirm each submission's exact due date in Blackboard and follow those dates when assigning the project weeks.

## AI Usage

Tools: ChatGPT.

What I used them for:

- Compared the permitted enhancement options and their expected scope.


## Milestone 2: Progress

Task status:

1. Review the current blog and existing Home.jsx change - Done. The existing code was reviewed before adding the enhancements. Full regression testing remains under task 8.
2. Write and push the Milestone 1 plan - Done. Commit: 0d65904, "Add final project plan".
3. Install Markdown packages and implement rendering, preview, and excerpts - Done.
4. Test and commit Markdown support - Done. Commit: e1dee59.
5. Add and test the search API - Done. Included in commit 90aaa46.
6. Add and test the search interface - Done. Included in commit 90aaa46.
7. Update the plan and submit Milestone 2 - In progress. This progress section is being prepared for submission.
8. Complete final testing and retest the original blog features - In progress. Initial enhancement checks are complete. A full regression test remains.
9. Update README and record the demonstration video - Not started.
10. Complete final documentation, merge, and submit - Not started.

What works now:

- Markdown rendering, shared create/edit preview, and readable post-card excerpts work. Headings, bold, italics, lists, links, code blocks, and tables display correctly. HTML entered in a post remains text. Saved formatting remains after refreshing.
  Commit: e1dee59, "Add Markdown rendering, live preview, and plain-text excerpts".

- Search matches post titles and bodies regardless of capitalization. The interface includes a clear button, a 300-millisecond typing delay, and an empty-results message. Search controls remain visible while loading, and outdated responses are ignored. Search works for visitors.
  Commit: 90aaa46, "Add debounced title and body search".

- The frontend production build and server syntax check pass.

Changes to the plan:

- Added a shared MarkdownContent component so the preview and saved post use the same rendering configuration.
- Added extra excerpt cleanup because remove-markdown left table pipes and separator lines visible.
- Committed the search backend and frontend together instead of using separate commits.
- The selected path and enhancements remain unchanged.

Problems:

- The home VPN prevented the backend from connecting to MongoDB Atlas. Turning it off restored the connection.
- Markdown table syntax remained in post-card excerpts. Additional cleanup removed the table separators and pipes.
- A downloaded server file contained an error response. The committed file was restored, and the search route was added directly in VS Code.

Remaining work:

- Run the full testing checklists, including punctuation, rapid typing, and search while logged in.
- Retest registration, login, logout, post creation, editing, deletion, and ownership restrictions after both enhancements.
- Record the final test results and any known issues.
- Update README with the enhancements, dependencies, setup instructions, and video link.
- Record the narrated demonstration.
- Update AI Usage, push the final changes, merge final-project into main, and submit.

## Final: Test Results

### Markdown Support

- Headings, bold, italics, links, and ordered and unordered lists display correctly - Pass.
- Tables display correctly and code blocks use a monospace font - Pass.
- The form preview matches the saved post - Pass.
- Create and edit forms show the preview, and saved formatting survives a refresh - Pass.
- Raw HTML remains plain text instead of becoming active HTML - Pass.
- Post-card excerpts are readable without Markdown formatting symbols or table separators - Pass.

### Search

- Results update after typing pauses - Pass.
- Search matches titles and bodies regardless of capitalization - Pass.
- Periods and asterisks are treated as literal characters without errors - Pass.
- Clear restores all posts - Pass.
- Searches without matches display a message - Pass.
- Search controls remain visible while results load - Pass.
- Rapid typing and clearing preserve the latest results - Pass.
- Search works for visitors and logged-in users - Pass.

### Original Blog Features

- A new user registers, logs out, and logs back in - Pass.
- A logged-in user creates and edits a post - Pass.
- Cancelling an edit leaves the saved post unchanged - Pass.
- Cancelling deletion preserves the post, and confirming deletion removes it - Pass.
- Another user's post does not show Edit or Delete controls - Pass.
- A logged-out visitor opening the create page is redirected to Login - Pass.

### Build Checks

- node --check server.js - Pass.
- npm --prefix client run build - Pass.

Known issues: No functional issues found during the completed browser checks.

Remaining submission work: Add the demonstration video link to README, commit and push the final documentation, merge final-project into main, and submit the repository and video links.

## AI Usage

Tools: ChatGPT.

What I used them for:

- Generated and explained Markdown rendering, preview, styling, and excerpt changes.
- Generated and explained the search route, query parameters, debounce, and outdated-response handling.
- Reviewed code, build output, and browser screenshots.

How I checked the result:

I reviewed the changes in VS Code, ran node --check server.js,
and ran npm --prefix client run build. I tested Markdown in the
create and edit forms, compared the preview with the saved post,
refreshed the post, and checked the home-page excerpt. I also
checked title and body searches, capitalization, empty results,
and clearing the search while logged out. Full regression testing
and final test documentation remain.


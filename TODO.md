# TODO: Add Delete Option for Book History in Student Side

## Backend Changes
- [x] Add DELETE route in `backend/routes/auth.js` to remove a specific history item by `bookId` for the authenticated user.

## Frontend Changes
- [x] Add `handleDeleteHistory` function in `src/contexts/LibraryContext.jsx` to call the new API and update the user data.
- [x] Modify `src/components/student/StudentBorrowHistory.jsx` to include a delete button for each history item, with confirmation prompt.

## Testing
- [ ] Test the delete functionality to ensure history items are removed correctly.
- [ ] Verify error handling for cases like invalid bookId or unauthorized access.

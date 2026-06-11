export const MESSAGES = {
  ERR_SOMETHING_WRONG: 'Something went wrong.',
  ERR_FIELD_REQUIRED: 'This field cannot be left blank.',
  ERR_INVALID_EMAIL: 'Please enter a valid email address.',
  ERR_DUPLICATE_EMAIL: 'This email address is already in use.',
  ERR_INVALID_ROLE: 'Invalid role. Please choose either Admin or Member.',
  ERR_UNEXPECTED_FORMAT: 'Unexpected response format from the server.',
  ERR_INVALID_NAME: 'Name must only contain alphabetic characters and spaces.',
  ERR_FETCH_FAILED: (status: number, statusText: string) =>
    `Failed to fetch users: ${status} ${statusText}`,

  MSG_LOADING: 'Loading…',
  MSG_FETCHING: 'Fetching users from the server…',
  MSG_FAILED_TO_LOAD: 'Failed to load users',
  MSG_NO_DATA: 'No Data Found',
  MSG_SELECT_ROWS_TO_DELETE: 'Select rows to delete',
  MSG_DELETE_SELECTED_TITLE: (count: number) =>
    `Delete ${count} selected row${count > 1 ? 's' : ''}`,
  MSG_DELETE_SELECTED_ARIA: (count: number) =>
    `Delete ${count} selected rows`,
} as const;

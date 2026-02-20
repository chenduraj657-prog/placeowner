import { createSlice } from '@reduxjs/toolkit';

const postsclice = createSlice({
  name: 'login',
  initialState: {
    createPostloading: false,
    PostData: null,
    Postrerror: null,
  },
  reducers: {
    PostRequest: state => {
      state.createPostloading = true;
      state.Postrerror = null;
    },
    PostSuccess: (state, action) => {
      state.createPostloading = false;
      state.PostData = action.payload;
    },
    PostFailure: (state, action) => {
      state.createPostloading = false;
      state.Postrerror = action.payload;
    },
  },
});

export const {
  PostRequest,
  PostSuccess,
  PostFailure,
} = Post.actions;

export default Post.reducer;
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    videos: [],
    currentPlaying: null,
    searchTerm:"",
    searchResults: [],
    nextPageToken: null,
    recommendedVideos: [],
}

const youtubeSlice = createSlice({
    name: "youtubeApp",
    initialState,
    reducers:{
        setVideos: (state, action) => {
            state.videos = action.payload;
        },
        setCurrentPlaying: (state, action) => {
            state.currentPlaying = action.payload;
        },
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        },
        setSearchResults: (state, action) => {
            state.searchResults = action.payload;
        },
        setNextPageToken: (state, action) => {
            state.nextPageToken = action.payload;
        },
        setRecommendedVideos: (state, action) => {
            state.recommendedVideos = action.payload;
        }
    }
})

export default youtubeSlice.reducer;
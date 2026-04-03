import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://72.62.231.238:5000";

interface AICharacterState {
  characters: any[];
  loading: boolean;
  error: string | null;
}

const initialState: AICharacterState = {
  characters: [],
  loading: false,
  error: null,
};

// GET ALL
export const getAICharacters = createAsyncThunk(
  "aiCharacter/getAICharacters",
  async () => {
    const response = await axios.get(`${BASE_URL}/api/admin/ai/getAllCharacters`);
    // Extract the array: check if it's in response.data or response.data.data
    const data = response.data?.data || response.data;
    return Array.isArray(data) ? data : [];
  }
);

// ADD
export const addAICharacter = createAsyncThunk(
  "aiCharacter/addAICharacter",
  async (data: FormData) => {
    const response = await axios.post(`${BASE_URL}/api/admin/ai/addCharacter`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data?.data || response.data;
  }
);

// UPDATE
export const updateAICharacter = createAsyncThunk(
  "aiCharacter/updateAICharacter",
  async ({ id, data }: { id: string; data: FormData }) => {
    const response = await axios.patch(`${BASE_URL}/api/admin/ai/updateCharacter/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data?.data || response.data;
  }
);

// DELETE
export const deleteAICharacter = createAsyncThunk(
  "aiCharacter/deleteAICharacter",
  async (id: string) => {
    await axios.delete(`${BASE_URL}/api/admin/ai/deleteCharacter/${id}`);
    return id;
  }
);

const aiCharacterSlice = createSlice({
  name: "aiCharacter",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAICharacters.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAICharacters.fulfilled, (state, action) => {
        state.loading = false;
        state.characters = action.payload; // Guaranteed array by Thunk
      })
      .addCase(getAICharacters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch";
      })
      .addCase(addAICharacter.fulfilled, (state, action) => {
        state.characters.unshift(action.payload);
      })
      .addCase(updateAICharacter.fulfilled, (state, action) => {
        const index = state.characters.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) state.characters[index] = action.payload;
      })
      .addCase(deleteAICharacter.fulfilled, (state, action) => {
        state.characters = state.characters.filter((c) => c._id !== action.payload);
      });
  },
});

export default aiCharacterSlice.reducer;
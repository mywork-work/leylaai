import { DangerRight, Success } from "@/api/toastServices";
import { apiInstanceFetch } from "@/utils/ApiInstance";
import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface UserState {
  impression: any[];
  total: number;
  isLoading: boolean;
  isSkeleton: boolean;
}

const initialState: UserState = {
  impression: [],
  total: 0,
  isLoading: false,
  isSkeleton: false,
};

// GET Tags
export const getImpression: any = createAsyncThunk(
  "api/admin/impression/getImpressions",
  async () => {
    return apiInstanceFetch.get(`api/admin/ai/tags`);
  }
);

// CREATE Tag
export const createImpression = createAsyncThunk(
  "api/admin/impression/createImpression",
  async (payload: string) => {
    // Calling the new addTag endpoint
    return apiInstanceFetch.post(`api/admin/ai/addTag`, { name: payload });
  }
);

// DELETE Tag (Kept same as per your instruction)
export const deleteImpression: any = createAsyncThunk(
  "api/admin/impression/deleteImpression",
  async (payload: string) => {
    return apiInstanceFetch.delete(`api/admin/impression/deleteImpression?impressionId=${payload}`);
  }
);

// UPDATE Tag (Kept same as per your instruction)
export const updateImpression = createAsyncThunk(
  "api/admin/impression/updateImpression",
  async (payload: any) => {
    return apiInstanceFetch.patch(
      `api/admin/impression/updateImpression?name=${payload?.name}&impressionId=${payload?.impressionId}`
    );
  }
);

const impressionSlice = createSlice({
  name: "impression",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // GET TAGS
    builder.addCase(getImpression.pending, (state) => {
      state.isSkeleton = true;
    });
    builder.addCase(getImpression.fulfilled, (state, action: PayloadAction<any>) => {
      state.isSkeleton = false;
      // Handle both cases: direct array or nested data
      const data = Array.isArray(action.payload) ? action.payload : action.payload.data;
      state.impression = data || [];
      state.total = data?.length || 0;
    });
    builder.addCase(getImpression.rejected, (state) => {
      state.isSkeleton = false;
    });

    // CREATE TAG
    builder.addCase(createImpression.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(createImpression.fulfilled, (state, action: PayloadAction<any>) => {
      state.isLoading = false;
      
      // FIX: Improved check to prevent "False Fail" messages
      // If the API returns status: true OR just returns the object with an _id
      const isSuccess = action.payload?.status || action.payload?._id;
      
      if (isSuccess) {
        const newTag = action.payload?.data || action.payload; // fallback to payload if no .data
        state.impression.unshift(newTag);
        Success("Tag Added Successfully");
      } else {
        DangerRight(action?.payload?.message || "Failed to add tag");
      }
    });
    builder.addCase(createImpression.rejected, (state) => {
      state.isLoading = false;
    });

    // DELETE TAG
    builder.addCase(deleteImpression.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(deleteImpression.fulfilled, (state, action: any) => {
      state.isLoading = false;
      if (action?.payload?.status || action.payload) {
        state.impression = state.impression.filter(
          (item) => item?._id !== action?.meta?.arg
        );
        Success("Tag Deleted Successfully");
      }
    });

    // UPDATE TAG
    builder.addCase(updateImpression.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(updateImpression.fulfilled, (state, action: PayloadAction<any>) => {
      state.isLoading = false;
      const updatedData = action.payload?.data || action.payload;
      if (updatedData?._id) {
        const index = state.impression.findIndex((item) => item?._id === updatedData._id);
        if (index !== -1) {
          state.impression[index] = { ...state.impression[index], ...updatedData };
          Success("Tag Updated Successfully");
        }
      }
    });
  },
});

export default impressionSlice.reducer;
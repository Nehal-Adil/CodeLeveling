import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import { toast } from "react-hot-toast";

export const useExecutionStore = create((set) => ({
  isExecuting: false,
  submission: null,

  executeCode: async (source_code, language_id, problemId) => {
    try {
      set({ isExecuting: true });

      const res = await axiosInstance.post(`/execute-code`, {
        source_code,
        language_id,
        problemId,
      });

      console.log("DATA: ", res.data.submission);
      set({ submission: res.data.submission });
      toast.success(res.data.message);
    } catch (error) {
      console.log("Error executing code", error);
      toast.error(error.response?.data?.message || "Error executing code");
    } finally {
      set({ isExecuting: false });
    }
  },
}));

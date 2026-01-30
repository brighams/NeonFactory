import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Line {
  id: string;
  points: [number, number, number][];
  color: string;
}

interface EditorState {
  selectedColor: string;
  lines: Line[];
  isDrawing: boolean;
  currentLine: [number, number, number][];
}

const initialState: EditorState = {
  selectedColor: '#39FF14', // neonGreen
  lines: [],
  isDrawing: false,
  currentLine: [],
};

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    setSelectedColor: (state, action: PayloadAction<string>) => {
      state.selectedColor = action.payload;
    },
    startDrawing: (state, action: PayloadAction<[number, number, number]>) => {
      state.isDrawing = true;
      state.currentLine = [action.payload];
    },
    addPointToLine: (state, action: PayloadAction<[number, number, number]>) => {
      state.currentLine.push(action.payload);
    },
    finishDrawing: (state) => {
      if (state.currentLine.length > 1) {
        state.lines.push({
          id: Date.now().toString(),
          points: state.currentLine,
          color: state.selectedColor,
        });
      }
      state.isDrawing = false;
      state.currentLine = [];
    },
    clearLines: (state) => {
      state.lines = [];
    },
  },
});

export const { setSelectedColor, startDrawing, addPointToLine, finishDrawing, clearLines } = editorSlice.actions;
export default editorSlice.reducer;

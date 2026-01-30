import { describe, it, expect } from 'vitest';
import editorReducer, {
  setSelectedColor,
  startDrawing,
  addPointToLine,
  finishDrawing,
  clearLines,
} from '../editorSlice';

describe('editorSlice', () => {
  const initialState = {
    selectedColor: '#39FF14',
    lines: [],
    isDrawing: false,
    currentLine: [],
  };

  it('should return initial state', () => {
    expect(editorReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle setSelectedColor', () => {
    const actual = editorReducer(initialState, setSelectedColor('#FF0040'));
    expect(actual.selectedColor).toBe('#FF0040');
  });

  it('should handle startDrawing', () => {
    const point: [number, number, number] = [1, 0, 1];
    const actual = editorReducer(initialState, startDrawing(point));

    expect(actual.isDrawing).toBe(true);
    expect(actual.currentLine).toEqual([point]);
  });

  it('should handle addPointToLine', () => {
    const stateWithDrawing = {
      ...initialState,
      isDrawing: true,
      currentLine: [[1, 0, 1]] as [number, number, number][],
    };

    const newPoint: [number, number, number] = [2, 0, 2];
    const actual = editorReducer(stateWithDrawing, addPointToLine(newPoint));

    expect(actual.currentLine).toHaveLength(2);
    expect(actual.currentLine[1]).toEqual(newPoint);
  });

  it('should handle finishDrawing', () => {
    const stateWithLine = {
      ...initialState,
      isDrawing: true,
      currentLine: [
        [1, 0, 1],
        [2, 0, 2],
      ] as [number, number, number][],
      selectedColor: '#FF0040',
    };

    const actual = editorReducer(stateWithLine, finishDrawing());

    expect(actual.isDrawing).toBe(false);
    expect(actual.currentLine).toEqual([]);
    expect(actual.lines).toHaveLength(1);
    expect(actual.lines[0].color).toBe('#FF0040');
    expect(actual.lines[0].points).toEqual([
      [1, 0, 1],
      [2, 0, 2],
    ]);
  });

  it('should not add line if only one point when finishing', () => {
    const stateWithOnePoint = {
      ...initialState,
      isDrawing: true,
      currentLine: [[1, 0, 1]] as [number, number, number][],
    };

    const actual = editorReducer(stateWithOnePoint, finishDrawing());

    expect(actual.lines).toHaveLength(0);
    expect(actual.isDrawing).toBe(false);
  });

  it('should handle clearLines', () => {
    const stateWithLines = {
      ...initialState,
      lines: [
        {
          id: '1',
          points: [
            [1, 0, 1],
            [2, 0, 2],
          ] as [number, number, number][],
          color: '#FF0040',
        },
      ],
    };

    const actual = editorReducer(stateWithLines, clearLines());
    expect(actual.lines).toEqual([]);
  });
});

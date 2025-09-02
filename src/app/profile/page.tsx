"use client"
import React, { useReducer } from "react";
function page() {

  // interface IActions {
  //   type: string,
  //   payload?: number
  // }

  type IActions =
    { type: "weight"; payload: number }
    | { type: "height"; payload: number }
    | { type: "bmi" };

  const initialState = {
    weight: 0,
    height: 0,
    bmi: 0,
  };

  const styleBmiInput = {
    outline: "none",
    border: "1px solid red"
  }

  const reducer = (state: typeof initialState, action: IActions) => {
    switch (action.type) {
      case "bmi":
        if (state.height <= 0) return { ...state, bmi: 0 };
        return { ...state, bmi: state.weight / Math.pow(state.height, 2) }
      case "weight":
        return { ...state, weight: action.payload }
      case "height":
        return { ...state, height: action.payload }
      default:
        throw new Error("Unknown action type")
    }
  }
  const [state, dispatch] = useReducer(reducer, initialState);
  return <div>
    <input style={styleBmiInput} type="number" placeholder="weight" name="weight" onChange={(e) => { dispatch({ type: "weight", payload: +e.target.value }) }} />
    <input style={styleBmiInput} type="number" placeholder="height in meter" name="height" onChange={(e) => { dispatch({ type: "height", payload: +e.target.value }) }} />
    <button onClick={() => { dispatch({ type: "bmi" }) }}>Submit</button>
    <h2>{state.bmi}</h2>
  </div>
}

export default page;

/* File: App.jsx located in RootFolder/src/ */
import { useState } from "react";

function App() {

  // Initialize state for form inputs
  const [InputData, setInputData] = useState({
    userGender: "", // for radio button
  });

  // Array of options
  const genderOptions = ["Male", "Female", "Other"];

  // Handle radio button change
  const onChangeGender = (event) => {
    setInputData({ ...InputData, userGender: event.target.value });
  };

  // Handle form submission
  const handleForm = (event) => {
    event.preventDefault();
    console.log("Form Submitted");
    console.log("Gender:", InputData.userGender);
  };

  return (
    <div>
      <h2>User Preferences</h2>

      <form onSubmit={handleForm}>
        {/* Radio Buttons */}
        <div>
          <p>Select Gender:</p>
          {genderOptions.map((gender, index) => (
            <label key={index}>
              <input
                type="radio"
                name="userGender"
                value={gender}
                checked={InputData.userGender === gender}
                onChange={onChangeGender}
              />
              {gender}
            </label>
          ))}
        </div>

        {/* Submit Button */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
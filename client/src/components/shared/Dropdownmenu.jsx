import React, { useState } from "react";
import styled from "styled-components";

const Dropdownmenu = ({ instructors }) => {
  const [selected, setSelected] = useState("");

  const handleSelect = (name) => {
    setSelected(name);
  };

  console.log("Dropdownmenu Instructors:", instructors); // Debugging

  return (
    <StyledWrapper>
      <div className="select">
        <div className="selected" data-default="All" data-value={selected}>
          {selected}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="1em"
            viewBox="0 0 512 512"
            className="arrow"
          >
            <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
          </svg>
        </div>
        <div className="options">
          <div title="All">
            <input
              id="all"
              name="option"
              type="radio"
              checked={selected === "All"}
              onChange={() => handleSelect("All")}
            />
            <label className="option" htmlFor="all" data-txt="All" />
          </div>
          {instructors.map((instructor, index) => (
            <div key={index} title={instructor.name}>
              <input
                id={`option-${index}`}
                name="option"
                type="radio"
                checked={selected === instructor.name}
                onChange={() => handleSelect("instructor.name")}
              />
              <label
                className="option"
                htmlFor={`option-${index}`}
                data-txt={instructor.name}
              />
            </div>
          ))}
        </div>
      </div>
    </StyledWrapper>
  );
};
const StyledWrapper = styled.div`
  .select {
    width: fit-content;
    cursor: pointer;
    position: relative;
    transition: 300ms;
    color: white;
    overflow: hidden;
  }

  .selected {
    background-color: #2a2f3b;
    padding: 5px;
    margin-bottom: 3px;
    border-radius: 5px;
    position: relative;
    z-index: 100000;
    font-size: 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .arrow {
    position: relative;
    right: 0px;
    height: 10px;
    transform: rotate(-90deg);
    width: 25px;
    fill: white;
    z-index: 100000;
    transition: 300ms;
  }

  .options {
    display: flex;
    flex-direction: column;
    border-radius: 5px;
    padding: 5px;
    background-color: #2a2f3b;
    position: relative;
    top: -100px;
    opacity: 0;
    transition: 300ms;
  }

  .select:hover > .options {
    opacity: 1;
    top: 0;
  }

  .select:hover > .selected .arrow {
    transform: rotate(0deg);
  }

  .option {
    border-radius: 5px;
    padding: 5px;
    transition: 300ms;
    background-color: #2a2f3b;
    width: 150px;
    font-size: 15px;
  }
  .option:hover {
    background-color: #323741;
  }

  .options input[type="radio"] {
    display: none;
  }

  .options label {
    display: inline-block;
  }
  .options label::before {
    content: attr(data-txt);
  }

  .options input[type="radio"]:checked + label {
    display: none;
  }

  .options input[type="radio"]#all:checked + label {
    display: none;
  }

  .select:has(.options input[type="radio"]#all:checked) .selected::before {
    content: attr(data-default);
  }
  .select:has(.options input[type="radio"]:checked) .selected::before {
    content: attr(data-value);
  }
`;

export default Dropdownmenu;

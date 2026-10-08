import React from "react";
import styles from "./utils.module.css";

function Input({ type, name, id, onChange, placeholder, width, value }) {
  return (
    <>
      <input
        style={{ width: width }}
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        className={styles.input}
        defaultValue={value}
      />
    </>
  );
}

export default Input;

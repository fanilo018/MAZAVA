import React from "react";
import styles from "./utils.module.css";

function Button({
  id,
  name,
  type,
  value,
  width,
  onClick,
  textColor,
  background,
  cursor,
}) {
  return (
    <button
      style={{
        width: width,
        color: textColor,
        backgroundColor: background,
        cursor: cursor,
      }}
      id={id}
      name={name}
      type={type}
      onClick={onClick}
      className={styles.btn}
    >
      {value}
    </button>
  );
}

export default Button;

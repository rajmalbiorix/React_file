import React from "react";

const Child = (props) => {
  console.log(props);
  // const {usersData} = props;
  return <>{props.usersData.firstName}</>;
};

export default Child;

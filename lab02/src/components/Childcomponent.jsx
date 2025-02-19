import React from "react";

class ChildComponent extends React.Component {
  render() {
    return (
      <>
        <h1>I just got from parent value: {this.props.myProp}</h1>
        <h2>Call function Sum: 6 + 7 = {this.props.sum(6, 7)}</h2>
      </>
    );
  }
}

export default ChildComponent;

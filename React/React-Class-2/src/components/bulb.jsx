import "../bulb.css";
import { useState } from "react";

const off_image =
  "https://engines.egr.uh.edu/sites/engines/files/images/page/light-bulb.png";
const on_image =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGKnLDiORAPaRs57GxxzrwN078_4UHTWj5uxl7U37H4XPKlykxWJUw8YbV&s=10";

const Bulb = () => {
  let [bulbIs, changeBulbTo] = useState(false);

  return (
    <>
      <div id="bulb-container">
        <img
          src={bulbIs === true ? on_image : off_image}
          alt="Bulb-OFF"
          id="image-bulb"
        />
        {bulbIs === true ? (
          <button onClick={() => changeBulbTo(false)} id="button-off">OFF</button>
        ) : (
          <button onClick={() => changeBulbTo(true)} id="button-on">ON</button>
        )}
      </div>
    </>
  );
};

export default Bulb;

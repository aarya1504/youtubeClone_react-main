import React from "react";
import Style from "../css/Sidebar.module.css";

import {
  Home,
  Clapperboard,
  Tv,
  History,
  ListVideo,
  Clock3,
  ThumbsUp,
  Download,
  ShoppingBag,
  Music2,
  Film,
  ChevronDown
} from "lucide-react";

const Sidebar = ({ toggle }) => {
  return (
    <aside
      className={`${Style.sidebar} ${
        toggle ? Style.open : Style.close
      }`}
    >
      <div className={Style.item}>
        <Home size={22} />
        <span>Home</span>
      </div>

      <div className={Style.item}>
        <Clapperboard size={22} />
        <span>Shorts</span>
      </div>

      <div className={Style.item}>
        <Tv size={22} />
        <span>Subscriptions</span>
      </div>

      <hr />

      <div className={Style.item}>
        <History size={22} />
        <span>History</span>
      </div>

      <div className={Style.item}>
        <ListVideo size={22} />
        <span>Playlists</span>
      </div>

      <div className={Style.item}>
        <Clock3 size={22} />
        <span>Watch later</span>
      </div>

      <div className={Style.item}>
        <ThumbsUp size={22} />
        <span>Liked videos</span>
      </div>

      <div className={Style.item}>
        <Download size={22} />
        <span>Downloads</span>
      </div>

      <hr />

      <h3 className={Style.heading}>Explore</h3>

      <div className={Style.item}>
        <ShoppingBag size={22} />
        <span>Shopping</span>
      </div>

      <div className={Style.item}>
        <Music2 size={22} />
        <span>Music</span>
      </div>

      <div className={Style.item}>
        <Film size={22} />
        <span>Movies</span>
      </div>

      <div className={Style.item}>
        <ChevronDown size={22} />
        <span>Show more</span>
      </div>
    </aside>
  );
};

export default Sidebar;
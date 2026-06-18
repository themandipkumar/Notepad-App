import React from "react";
import { MdOutlinePushPin, MdCreate, MdDelete } from "react-icons/md";
import moment from "moment";

const NoteCard = ({
  title,
  date,
  content,
  tags,
  isPinned,
  onEdit,
  onDelete,
  onPinNote,
}) => {

  return (
    <div className="border rounded p-4 bg-slate-500 hover:shadow-2xl transition-all ease-in-out">
      <div className="flex items-center justify-between">
        <div>
          <h6 className="text-sm font-medium">{title}</h6>
          <span className="text-xs text-slate-50">
            {moment(date).format(" DD MMM YYYY ")}
          </span>
        </div>
        <MdOutlinePushPin
          className={`icon-btn ${isPinned ? "text-primary" : "text-slate-300"}`}
          onClick={onPinNote}
        />
      </div>

      <p className="text-xs text-slate-200 mt-2">{content?.slice(0, 60)}</p>

      <div className="flex items-center justify-between mt-2">
        {/* <div className="text-xs text-slate-300">
          {tags.map((items) => `#${items}`)}
        </div> */}

        <div className="text-xs text-slate-300">
          {tags?.map((tag, index) => (
            <span key={index} className="mr-2">
              #{tag}
            </span>
          ))}
          {/* {tags?.[0]?.split(",").map((item, index) => (
            <span key={index} className="mr-2">
              #{item.trim()}
            </span>
          ))} */}
        </div>

        <div className="flex items-center gap-2">
          <MdCreate
            className="icon-btn hover:text-green-600"
            onClick={onEdit}
          />
          <MdDelete
            className="icon-btn hover:text-red-500"
            onClick={onDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default NoteCard;

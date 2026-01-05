import React, { useState } from "react";
import { FaQuestionCircle, FaLightbulb, FaThumbsUp, FaFrown } from "react-icons/fa";
import "../assets/style.css"; // import your stylesheet

export default function InfoSidebar() {
    const [open, setOpen] = useState(false);

    const items = [
        { icon: <FaQuestionCircle />, label: "Ваши прашања" },
        { icon: <FaLightbulb />, label: "Ваши предлози" },
        { icon: <FaThumbsUp />, label: "Ваши пофалби" },
        { icon: <FaFrown />, label: "Ваши поплаки" },
    ];

    return (
        <div
            className={`info-sidebar ${open ? "open" : ""}`}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
        >
            <div className="info-sidebar-inner">
                {items.map((item, index) => (
                    <div key={index} className="info-item d-flex align-items-center mb-3">
                        <div className="icon me-2">{item.icon}</div>
                        {open && <span className="label">{item.label}</span>}
                    </div>
                ))}
            </div>
            <div className="info-sidebar-footer">
                <FaQuestionCircle />
            </div>
        </div>
    );
}

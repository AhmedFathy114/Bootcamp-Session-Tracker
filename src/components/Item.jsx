function Item({session , handleCompeleted , handleDelete}) {
    return (
        <>
            <div className={`session-item ${session.completed?'completed' : ''}`}>
                <input type="checkbox"
                className="checkbox-container checkbox-custom"
                checked={session.completed}
                onChange={() => handleCompeleted(session?.id)}
                />

                <div className="session-info">
                    <h3 className="session-name">{session.title}</h3>
                    <p className="session-details">
                        {session.date} .{session.topic} / {session.instructor}
                    </p>

                </div>
                    <button className="btn-delete"
                    onClick={() => handleDelete(session.id)}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            >
                            <path d="M3 6h18" />
                            <path d="M8 6V4h8v2" />
                            <path d="M19 6l-1 14H6L5 6" />
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            </svg>
                    </button>
            </div>
        </>
    )
}

export default Item

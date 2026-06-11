import Item from "./Item"

function List({data , handleCompeleted , handleDelete , all}) {
    return (
        <>
            {all > 0 && 
            <div className="card">
                <h2 className="list-section-title">Upcoming & Completed</h2>
                <div className="sessions-list">
                    {
                        data.map((session) => (
                            <Item session={session} key={session.id} handleCompeleted={handleCompeleted} handleDelete={handleDelete}/>
                        ))
                    }
                </div>
            </div>
            }
        </>
    )
}

export default List

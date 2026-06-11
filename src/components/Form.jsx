import { useState } from "react"

function Form({data , handleAddSession}) {
    const [title , setTitle] = useState('');
    const [date , setDate] = useState('');
    const [topic , setTopic] = useState('');
    const [instructor , setInstructor] = useState('');

    function handleSubmit(e){
        e.preventDefault();
        if(!title || !date || !topic || !instructor) return;
        const newSession ={
            id: data[data.length-1]?.id+1 || 1,
            title:title,
            date:date,
            topic:topic,
            instructor:instructor,
            completed:false
        }

        handleAddSession(newSession);
        setDate('');
        setInstructor('');
        setTitle('');
        setTopic('');
    }

    return (
        <>
        <div className="card form-card">
            <h2 className="form-title">Add New Session</h2>
                <form action="" onSubmit={handleSubmit}>
                    <div className="form-body">
                    <div className="form-group">
                        <label htmlFor="">Session Title</label>
                        <input type="text" 
                        className="form-control"
                        placeholder="e.g. React"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="">Session Date</label>
                        <input type="date" 
                        className="form-control"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="">Session Topic</label>
                        <input type="text" 
                        className="form-control"
                        placeholder="e.g. Hooks"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="">Session instructor</label>
                        <input type="text" 
                        className="form-control"
                        placeholder="jane Doe"
                        value={instructor}
                        onChange={(e) => setInstructor(e.target.value)}
                        />
                    </div>
                    <button className="btn-add">Add Session</button>
                
                </div>

                </form>

            </div>
        </>
    )
}

export default Form

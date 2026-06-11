function Progress({completed , all}) {
    const percantege = completed/all * 100 || 0;
    return (
        <>
            <div className="card">
                <div className="progress-header">

                    <p className="progress-text">Completed: <strong>{completed}</strong> / Total: <strong>{all}</strong> Sessions</p>
                    
                    <p className="progress-badge">{Math.round(percantege)}%</p>
                </div>

                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{width:`${percantege}%`}}>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Progress

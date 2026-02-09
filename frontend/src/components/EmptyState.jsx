/**
 * EmptyState Component
 * Displays a message when no data is available
 */
function EmptyState({ icon = '📭', title, message }) {
    return (
        <div className="empty-state">
            <div className="empty-state-icon">{icon}</div>
            <h3 className="empty-state-title">{title}</h3>
            <p className="empty-state-text">{message}</p>
        </div>
    );
}

export default EmptyState;

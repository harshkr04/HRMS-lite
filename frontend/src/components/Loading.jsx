/**
 * Loading Component
 * Displays a loading spinner with optional message
 */
function Loading({ message = 'Loading...' }) {
    return (
        <div className="loading">
            <div className="loading-spinner"></div>
            <span>{message}</span>
        </div>
    );
}

export default Loading;

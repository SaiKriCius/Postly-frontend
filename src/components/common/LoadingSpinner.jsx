const LoadingSpinner = ({ size = "md", className = "" }) => {
    const sizeClass = `loading-${size}`;

    // If no custom color/style is passed via className, default to our glowing neon blue
    const defaultStyles = className ? className : "text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]";

    return <span className={`loading loading-spinner ${sizeClass} ${defaultStyles}`} />;
};

export default LoadingSpinner;


interface SkeletonProps {
    className?: string;
    width?: string | number;
    height?: string | number;
}

export default function Skeleton({ className = '', width, height }: SkeletonProps) {
    const style = {
        width: width,
        height: height,
    };

    return (
        <div
            className={`bg-white/5 animate-pulse rounded-md ${className}`}
            style={style}
        />
    );
}

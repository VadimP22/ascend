import type { ReactNode } from "react";
import styles from "./AppCard.module.css";

type AppCardProps = {
    children: ReactNode;
    className?: string;
};

function AppCard({ children, className }: AppCardProps) {
    return <div className={`${styles.AppCard}${className ? ` ${className}` : ""}`}>{children}</div>;
}

export default AppCard;

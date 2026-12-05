import type { ReactNode } from "react";
import styles from "./AppButton.module.css";

type AppButtonProps = {
    primary?: boolean;
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
};

function AppButton({ primary = false, children, onClick, disabled = false }: AppButtonProps) {
    return (
        <button
            type="button"
            className={
                primary ? `${styles.AppButton} ${styles.AppButton_primary}` : styles.AppButton
            }
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

export default AppButton;

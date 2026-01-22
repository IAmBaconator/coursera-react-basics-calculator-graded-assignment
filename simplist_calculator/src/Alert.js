function Alert(props) {
    return (
        <alert className={props ? 'alert' : 'hidden'}>
            Please enter a value between 0-9.
        </alert>
    );
};

export default Alert;
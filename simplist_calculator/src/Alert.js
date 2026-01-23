function Alert(props) {
    return (
        <div className={props.alert ? 'alert' : 'hidden'}>
            Please enter a value between 0-9.
        </div>
    );
};

export default Alert;
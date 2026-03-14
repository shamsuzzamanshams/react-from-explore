import React, { useState } from 'react';

const ControledField = () => {

	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	
	const handlePasswordOnChange = e => {
		console.log(e.target.value);
		setPassword(e.target.value);

		if (password.length < 6) {
			setError("Password must be more then 6 character");
		}
		else {
			setError('');
		}

	}
	return (
		<div>
			<form>
				<input type="email" name="email" id="" placeholder='Email' required />
				<br />
				<input
					type="password" name="password" id="" placeholder='password'
					onChange={handlePasswordOnChange} defaultValue={password} required />
				<br />
				<input type="submit" value="Submit" />
			</form>
			<p style={{ color: 'red' }}>
				<small>{error}</small>
			</p>
		</div>
	);
};

export default ControledField;
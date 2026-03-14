import React from 'react';

const FromAction = () => {
	const handleFromAction = (formData) => {
		console.log(formData.get('name'));
		console.log(formData.get('email'));

	}
	return (
		<div>
			<form action={handleFromAction}>
				<input type="text" name="name" placeholder='Your Name' />
				<br />
				<input type="email" name="email" placeholder='Your Mail' />
				<br />
				<input type="submit" value="submit" />
			</form>
		</div>
	);
};

export default FromAction;
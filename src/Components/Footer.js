import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer style={{ borderTop: '1px solid #e6e6e6', padding: '1rem', textAlign: 'center', marginTop: '2rem' }}>
			<div style={{ color: '#666' }}>&copy; {year} MyApp. All rights reserved.</div>
			<div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
				<Link to="/">Privacy</Link>
				<Link to="/">Terms</Link>
				<Link to="/">Contact</Link>

			</div>
		</footer>
	);
}

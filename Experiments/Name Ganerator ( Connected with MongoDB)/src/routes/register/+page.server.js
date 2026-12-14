//receives the register form

import { fail, redirect } from '@sveltejs/kit';
import { callUser } from '#lib/server/userAPI.js';

export const actions = {
    default: async ({ request }) => {

        //the form arrives as "form data". Each .get() names an input's name.
        const formData = await request.formData();
        const username = formData.get('username');
		const password = formData.get('password');

        console.log('Register action received...', username);

        const result = await callUser('POST', '/register', {
            username: username,
            password: password
        });

        if (result.status !== 201) {
			return fail(result.status, { message: result.data.message, username: username });
		}

        redirect(303, '/login');
    }

    

    

}
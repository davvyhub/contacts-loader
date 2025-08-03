import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NCB_BASE_URL,
  headers: {
    'x-nocodeapi-key': process.env.NCB_API_KEY,
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

export default {
  insertContact: async (contact) => {
    const payload = {
      id:         contact.id,
      firstName:  contact.firstName ?? '',
      lastName:   contact.lastName  ?? '',
      email:      contact.email     ?? '',
      phone:      contact.phone     ?? '',
      dateAdded:  contact.dateAdded ?? ''
    };
    return api.post('/contacts', payload);
  }
};

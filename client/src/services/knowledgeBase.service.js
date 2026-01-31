import api from './api';

const getAll = async () => {
    const response = await api.get('/knowledge-base');
    return response.data;
};

const getById = async (id) => {
    const response = await api.get(`/knowledge-base/${id}`);
    return response.data;
};

const create = async (data) => {
    const response = await api.post('/knowledge-base', data);
    return response.data;
};

const update = async (id, data) => {
    const response = await api.put(`/knowledge-base/${id}`, data);
    return response.data;
};

const remove = async (id) => {
    const response = await api.delete(`/knowledge-base/${id}`);
    return response.data;
};

const knowledgeBaseService = {
    getAll,
    getById,
    create,
    update,
    delete: remove
};

export default knowledgeBaseService;

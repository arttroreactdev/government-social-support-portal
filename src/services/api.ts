import axios from 'axios';
import {OpenAI} from 'openai';
import {ApplicationFormData, ApplicationSubmissionResponse} from '../types/application';

const api = axios.create({
    baseURL: '/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const submitApplication = async (
    data: ApplicationFormData
): Promise<ApplicationSubmissionResponse> => {
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!data.personal.email.includes('@')) {
        throw new Error('Invalid email address');
    }

    const referenceNumber = generateReferenceNumber();

    return {
        success: true,
        referenceNumber,
        message: 'Application submitted successfully'
    };
};

const generateReferenceNumber = (): string => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `APP-${timestamp}-${random.toString().padStart(4, '0')}`;
};

export async function callAiAPI(prompt: string, model = 'gpt-3.5-turbo',) {
    const url = import.meta.env.VITE_API_URL;
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

    if (!apiKey) {
        throw new Error('API key not configured');
    }

    if (!url) {
        throw new Error('URL not configured');
    }
    const openai = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true,
    });
    const {output_text} = await openai.responses.create({
        model: model,
        input: prompt
    });

    return output_text;
}


export default api;

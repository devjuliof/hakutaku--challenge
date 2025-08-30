import { Document } from '../types/document'

export const mockDocuments: Document[] = [
	{
		id: '1',
		title: 'API Documentation',
		content: 'Complete API reference for Hakutaku platform',
		category: 'api',
		tags: ['api', 'reference', 'backend'],
		createdAt: '2024-01-15',
		author: 'João Silva',
	},
	{
		id: '2',
		title: 'User Guide',
		content: 'How to use Hakutaku knowledge management system',
		category: 'docs',
		tags: ['guide', 'tutorial', 'frontend'],
		createdAt: '2024-01-20',
		author: 'Maria Santos',
	},
	{
		id: '3',
		title: 'Architecture Overview',
		content: 'System architecture and design patterns',
		category: 'wiki',
		tags: ['architecture', 'design', 'system'],
		createdAt: '2024-01-10',
		author: 'Pedro Costa',
	},
	{
		id: '4',
		title: 'Getting Started',
		content: 'Quick start guide for new developers',
		category: 'docs',
		tags: ['guide', 'beginner', 'setup'],
		createdAt: '2024-01-25',
		author: 'Ana Costa',
	},
	{
		id: '5',
		title: 'Database Schema',
		content: 'Complete database schema documentation',
		category: 'wiki',
		tags: ['database', 'schema', 'backend'],
		createdAt: '2024-01-12',
		author: 'Carlos Lima',
	},
]

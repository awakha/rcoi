'use client';

import type {
  DocumentInput,
  DocumentMaterial,
  FileFormat,
  NewsInput,
  NewsMaterial,
} from '@rcoi/contracts';
import { baseApi } from '@/shared/api';

interface Publication {
  id: number;
  isPublished: boolean;
}

const invalidatesNews = ['News', 'Audit'] as const;
const invalidatesDocuments = ['Document', 'Audit'] as const;

/** Новости и документы в админке, вместе с черновиками */
const materialApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getNews: build.query<NewsMaterial[], void>({
      query: () => '/admin/news',
      providesTags: ['News'],
    }),
    saveNews: build.mutation<NewsMaterial, { id?: number; input: NewsInput }>({
      query: ({ id, input }) => ({
        url: id ? `/admin/news/${id}` : '/admin/news',
        method: id ? 'PUT' : 'POST',
        body: input,
      }),
      invalidatesTags: invalidatesNews,
    }),
    publishNews: build.mutation<NewsMaterial, Publication>({
      query: ({ id, isPublished }) => ({
        url: `/admin/news/${id}/publication`,
        method: 'PATCH',
        body: { isPublished },
      }),
      invalidatesTags: invalidatesNews,
    }),
    deleteNews: build.mutation<void, number>({
      query: (id) => ({ url: `/admin/news/${id}`, method: 'DELETE' }),
      invalidatesTags: invalidatesNews,
    }),

    getDocuments: build.query<DocumentMaterial[], void>({
      query: () => '/admin/documents',
      providesTags: ['Document'],
    }),
    saveDocument: build.mutation<DocumentMaterial, { id?: number; input: DocumentInput }>({
      query: ({ id, input }) => ({
        url: id ? `/admin/documents/${id}` : '/admin/documents',
        method: id ? 'PUT' : 'POST',
        body: input,
      }),
      invalidatesTags: invalidatesDocuments,
    }),
    publishDocument: build.mutation<DocumentMaterial, Publication>({
      query: ({ id, isPublished }) => ({
        url: `/admin/documents/${id}/publication`,
        method: 'PATCH',
        body: { isPublished },
      }),
      invalidatesTags: invalidatesDocuments,
    }),
    deleteDocument: build.mutation<void, number>({
      query: (id) => ({ url: `/admin/documents/${id}`, method: 'DELETE' }),
      invalidatesTags: invalidatesDocuments,
    }),
    attachFile: build.mutation<DocumentMaterial, { id: number; file: File }>({
      query: ({ id, file }) => {
        const body = new FormData();
        body.append('file', file);
        return { url: `/admin/documents/${id}/files`, method: 'POST', body };
      },
      invalidatesTags: invalidatesDocuments,
    }),
    detachFile: build.mutation<DocumentMaterial, { id: number; format: FileFormat }>({
      query: ({ id, format }) => ({
        url: `/admin/documents/${id}/files/${format}`,
        method: 'DELETE',
      }),
      invalidatesTags: invalidatesDocuments,
    }),
  }),
});

export const {
  useGetNewsQuery,
  useSaveNewsMutation,
  usePublishNewsMutation,
  useDeleteNewsMutation,
  useGetDocumentsQuery,
  useSaveDocumentMutation,
  usePublishDocumentMutation,
  useDeleteDocumentMutation,
  useAttachFileMutation,
  useDetachFileMutation,
} = materialApi;

import {Document} from '@langchain/documents';
import {RecursiveCharacterTextSpliter} from '@langchain/textsplitters';
import { knowledgeData } from '../data/knowledge.js';

const splitter = new RecursiveCharacterTextSpliter({
    chunkSize:300,
    chunkOverlap:50
});

export const loadKnowledgeDocuments = async() =>{
    const documents = knowledgeData.map((item) =>{
        return new Document({
            pageContent:item.content,
            metadata:{
                documentId:item.id,
                title:item.title,
                category:item.category,
                source:"knowledge-base"
            }

        })

    })
    return documents;
}

export const splitKnowledgeDocuments = async()=>{
    const documents = await loadKnowledgeDocuments();
    const chunks = await splitter.splitDocuments(documents)
    return chunks;
}
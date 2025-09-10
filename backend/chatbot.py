# chatbot.py
from langdetect import detect

import json
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, pipeline
from rapidfuzz import fuzz

# Chargement du modèle
model_name = "google/flan-t5-small"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSeq2SeqLM.from_pretrained(model_name)
generator = pipeline("text2text-generation", model=model, tokenizer=tokenizer)

# Chargement des données
# with open("data_qa.json", "r", encoding="utf-8") as f:
#     qa_data = json.load(f)


with open("data_qa.json", "r", encoding="utf-8") as f:
    qa_data_fr = json.load(f)

with open("data_qa_ar.json", "r", encoding="utf-8") as f:
    qa_data_ar = json.load(f)

# def find_best_answer(question):
#     best_score = 0
#     best_answer = None
#     for qa in qa_data:
#         score = fuzz.partial_ratio(question.lower(), qa["instruction"].lower())
#         if score > best_score and score > 70:
#             best_score = score
#             best_answer = qa["output"]
#     return best_answer
# def find_best_answer(question):
#     best_score = 0
#     best_answer = None
#     for qa in qa_data:
#         score = fuzz.partial_ratio(question.lower(), qa["instruction"].lower())
#         if score > best_score and score > 70:
#             best_score = score
#             best_answer = qa["output"]
#     if best_answer:
#         # Reformater la réponse en texte lisible
#         formatted = ""
#         for i, item in enumerate(best_answer, 1):
#             doc = item.get("document", "").strip()
#             prov = item.get("provenance", "").strip()
#             formatted += f"{i}. 📄 **Document** : {doc}\n   🏛️ **Provenance** : {prov}\n\n"
#         return formatted.strip()
#     return None
# def find_best_answer(question, qa_data):
#     best_score = 0
#     best_answer = None
#     for qa in qa_data:
#         score = fuzz.partial_ratio(question.lower(), qa["instruction"].lower())
#         if score > best_score and score > 70:
#             best_score = score
#             best_answer = qa["output"]
#     if best_answer:
#         formatted = ""
#         for i, item in enumerate(best_answer, 1):
#             doc = item.get("document", "").strip()
#             prov = item.get("provenance", "").strip()
#             formatted += f"{i}. 📄 الوثيقة : {doc}\n   🏛️ المصدر : {prov}\n\n" if detect(question) == 'ar' else f"{i}. 📄 **Document** : {doc}\n   🏛️ **Provenance** : {prov}\n\n"
#         return formatted.strip()
#     return None
def find_best_answer(question, qa_data):
    best_score = 0
    best_answer = None
    for qa in qa_data:
        score = fuzz.partial_ratio(question.lower(), qa["instruction"].lower())
        if score > best_score and score > 70:
            best_score = score
            best_answer = qa["output"]

    if best_answer:
        lang = detect(question)
        formatted_items = []
        for i, item in enumerate(best_answer, 1):
            doc = item.get("document", "").strip()
            prov = item.get("provenance", "").strip()
            if lang == 'ar':
                formatted_items.append(f"<li><b>📄 الوثيقة :</b> {doc}<br><b>🏛️ المصدر :</b> {prov}</li>")
            else:
                formatted_items.append(f"<li><b>📄 Document :</b> {doc}<br><b>🏛️ Provenance :</b> {prov}</li>")
        return f"<ol>{''.join(formatted_items)}</ol>"
    return None



# def get_response(question):
#     answer = find_best_answer(question)
#     if answer:
#         return {"type": "data", "answer": answer}
#     else:
#         prompt = f"Réponds à la question suivante : {question}"
#         response = generator(prompt, max_new_tokens=256)
#         return {"type": "ai", "answer": response[0]["generated_text"]}
def get_response(question):
    lang = detect(question)
    qa_data = qa_data_ar if lang == 'ar' else qa_data_fr

    answer = find_best_answer(question, qa_data)
    if answer:
        return {"type": "data", "answer": answer}
    else:
        prompt = f"Réponds à la question suivante : {question}" if lang != 'ar' else f"أجب عن السؤال التالي : {question}"
        response = generator(prompt, max_new_tokens=256)
        return {"type": "ai", "answer": response[0]["generated_text"]}


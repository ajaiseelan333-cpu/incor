import requests

def test_symptoms():
    url = "http://localhost:8000/api/symptoms/analyze"
    data = {
        "patient_id": "pat-001",
        "description": "I have a sharp pain in my chest and it's difficult to breathe."
    }
    try:
        response = requests.post(url, data=data)
        print("Status Code:", response.status_code)
        print("Response:", response.json())
    except Exception as e:
        print("Request failed:", e)

if __name__ == "__main__":
    test_symptoms()

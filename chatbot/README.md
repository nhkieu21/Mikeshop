run backend and frontend
rasaenv38\Scripts\activate
rasa train
rasa run actions 

rasaenv38\Scripts\activate
rasa run --enable-api --cors "*"

@echo off
echo Setting up MyProject...

echo.
echo Setting up Backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
copy env.example .env
echo Backend setup complete!

echo.
echo Setting up Mobile App...
cd ..\mobile
npm install
echo Mobile app setup complete!

echo.
echo Setup complete! 
echo.
echo To start the backend:
echo   cd backend
echo   venv\Scripts\activate
echo   python main.py
echo.
echo To start the mobile app:
echo   cd mobile
echo   npm start
echo   npm run android (in another terminal)
echo.
pause



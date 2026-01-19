# Weather Forecast Service

A small backend service that provides daily temperature forecasts around 14:00 local time (adjustable) using the public yr.no (MET Norway) weather API.
The service exposes an HTTP API, serves a minimal Web UI and CLI, and can be run locally or via Docker with minimal setup.


## Problem Statement

The goal of this project is to implement a simple API service that:

* Returns daily temperature forecasts for Belgrade, Serbia (default)
* Targets a specific local time (~14:00)
* Works for as many upcoming days as possible
* Uses the official yr.no weather API as the data source


## Key Features
* HTTP API built with Node.js + TypeScript
* Default location: Belgrade, Serbia
* Custom location support:
  * by coordinates (lat, lon)
  * by place name (q, via GeoNames)
* Timezone-aware forecast selection
* In-memory caching to reduce external API calls
* Simple Web UI for browser usage
* Minimal CLI for quick access from terminal
* Dockerized for easy deployment


## API

`GET /api/v0/weather`
`
### Query options:
* No parameters — default location (Belgrade)
* ?q=Berlin — search by place name
* ?lat=52.52&lon=13.405 — explicit coordinates

### Response (example):

```json
{
  "location": {
    "name": "Belgrade, Serbia",
    "lat": 44.8163,
    "lon": 20.4605,
    "timezone": "Europe/Belgrade"
  },
  "targetHour": 14,
  "forecast": [
    {
      "time": "2024-03-28 14:00:00",
      "temperature": 17.3
    }
  ]
}
```

## Web Interface

The service also exposes a minimal browser UI at:

`GET /`

It allows searching by location name or coordinates and displays daily temperature forecasts.


## CLI
`npm run cli:tsx`

`npm run cli:tsx -- Belgrade`

`npm run cli:tsx -- 44.8,20.4`

## Running Locally

```
npm install
npm run dev
```

Service will be available at:

http://localhost:3000

## Docker

Build and run using Docker:

```
docker build -t weather-forecast .
docker run -p 3000:3000 weather-forecast
```

## Design Notes
* Native ESM (type: module) is used throughout the project
* Timezone handling is explicit and based on coordinates
* Caching is implemented in-memory for simplicity
* Rate limiting configuration is present but not yet enforced


## Possible Improvements
* Add request rate limiting
* Add automated tests
* Improve error handling and validation
* Persist cache across restarts
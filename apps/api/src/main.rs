use axum::{http::Method, routing::get, Json, Router};
use serde::Serialize;
use sqlx::postgres::PgPoolOptions;
use std::{env, net::SocketAddr};
use tower_http::{cors::{Any, CorsLayer}, trace::TraceLayer};

#[derive(Serialize)]
struct Health {
    status: &'static str,
    service: &'static str,
    payments: &'static str,
    blockchain: &'static str,
}

async fn health() -> Json<Health> {
    Json(Health {
        status: "ok",
        service: "maya-coin-api",
        payments: "mock_only",
        blockchain: "disabled",
    })
}

#[tokio::main]
async fn main() {
    dotenvy::dotenv().ok();
    tracing_subscriber::fmt()
        .with_env_filter("maya_coin_api=info,tower_http=info")
        .init();

    let database_url = env::var("DATABASE_URL")
        .expect("DATABASE_URL must be configured; copy .env.example to .env");
    let pool = PgPoolOptions::new()
        .max_connections(10)
        .connect(&database_url)
        .await
        .expect("could not connect to PostgreSQL");

    sqlx::migrate!("./migrations")
        .run(&pool)
        .await
        .expect("database migrations failed");

    let cors = CorsLayer::new()
        .allow_origin(Any) // Tighten to WEB_ORIGIN before any public deployment.
        .allow_methods([Method::GET, Method::POST])
        .allow_headers(Any);

    let app = Router::new()
        .route("/health", get(health))
        .with_state(pool)
        .layer(cors)
        .layer(TraceLayer::new_for_http());

    let port: u16 = env::var("API_PORT").unwrap_or_else(|_| "8080".into())
        .parse().expect("API_PORT must be a valid port");
    let address = SocketAddr::from(([127, 0, 0, 1], port));
    let listener = tokio::net::TcpListener::bind(address).await.expect("bind failed");
    tracing::info!("MAYA COIN API listening on {}", address);
    axum::serve(listener, app).await.expect("server failed");
}

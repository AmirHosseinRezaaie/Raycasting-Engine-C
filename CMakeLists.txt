cmake_minimum_required(VERSION 3.24)
project(raycasting_engine C)

include(FetchContent)

set(CMAKE_C_STANDARD 99)
set(CMAKE_C_STANDARD_REQUIRED ON)
if(EMSCRIPTEN)
  set(PLATFORM Web CACHE STRING "raylib target platform" FORCE)
endif()
set(BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
set(BUILD_GAMES OFF CACHE BOOL "" FORCE)
set(BUILD_SHARED_LIBS OFF CACHE BOOL "" FORCE)
set(SUPPORT_MODULE_RAUDIO OFF CACHE BOOL "" FORCE)

FetchContent_Declare(
  raylib
  URL https://github.com/raysan5/raylib/archive/refs/tags/5.5.tar.gz
  DOWNLOAD_EXTRACT_TIMESTAMP TRUE
)
FetchContent_MakeAvailable(raylib)

add_executable(raycasting_engine
  main.c
  map.c
  player.c
  raycaster.c
  map_io.c
)

target_link_libraries(raycasting_engine PRIVATE raylib)
if(NOT EMSCRIPTEN)
  target_link_libraries(raycasting_engine PRIVATE m)
endif()

if(EMSCRIPTEN)
  set_target_properties(raycasting_engine PROPERTIES
    OUTPUT_NAME raycaster
    SUFFIX ".html"
    RUNTIME_OUTPUT_DIRECTORY "${CMAKE_SOURCE_DIR}/web/public/game"
  )

  target_compile_definitions(raycasting_engine PRIVATE PLATFORM_WEB)
  target_compile_options(raycasting_engine PRIVATE -O3 -Wall -Wextra)
  target_link_options(raycasting_engine PRIVATE
    "-sUSE_GLFW=3"
    "-sWASM=1"
    "-sASYNCIFY"
    "-sALLOW_MEMORY_GROWTH=1"
    "-sFORCE_FILESYSTEM=1"
    "-sASSERTIONS=1"
    "-lidbfs.js"
    "--preload-file" "${CMAKE_SOURCE_DIR}/web/game/default_map.txt@/seed/default_map.txt"
    "--pre-js" "${CMAKE_SOURCE_DIR}/web/game-pre.js"
    "--shell-file" "${CMAKE_SOURCE_DIR}/web/game-shell.html"
  )
else()
  message(STATUS "Native builds are managed by the existing Makefile.")
endif()

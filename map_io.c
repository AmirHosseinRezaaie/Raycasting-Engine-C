#include <stdio.h>
#include <math.h>
#include "map.h"
#include "map_io.h"
#include "player.h"
#include "constants.h"

bool save_map(const char *filename)
{
    FILE *file = fopen(filename, "w");
    if (!file)
        return false;

    fprintf(file, "%d %d\n", MAP_WIDTH, MAP_HEIGHT);

    for (int y = 0; y < MAP_HEIGHT; y++)
    {
        for (int x = 0; x < MAP_WIDTH; x++)
        {
            fprintf(file, "%d", world_map[x][y]);
            if (x < MAP_WIDTH - 1)
                fprintf(file, " ");
        }
        fprintf(file, "\n");
    }

    fclose(file);
    return true;
}

bool load_map(const char *filename)
{
    FILE *file = fopen(filename, "r");
    if (!file)
        return false;

    int width, height;
    if (fscanf(file, "%d %d", &width, &height) != 2)
    {
        fclose(file);
        return false;
    }

    if (width != MAP_WIDTH || height != MAP_HEIGHT)
    {
        fclose(file);
        return false;
    }

    int loaded_map[MAP_WIDTH][MAP_HEIGHT];
    for (int y = 0; y < MAP_HEIGHT; y++)
    {
        for (int x = 0; x < MAP_WIDTH; x++)
        {
            if (fscanf(file, "%d", &loaded_map[x][y]) != 1 ||
                (loaded_map[x][y] != EMPTY_VALUE && loaded_map[x][y] != WALL_VALUE))
            {
                fclose(file);
                return false;
            }
        }
    }

    fclose(file);

    /* Keep a closed boundary so DDA can always terminate safely. */
    for (int x = 0; x < MAP_WIDTH; x++)
    {
        if (loaded_map[x][0] != WALL_VALUE || loaded_map[x][MAP_HEIGHT - 1] != WALL_VALUE)
            return false;
    }
    for (int y = 0; y < MAP_HEIGHT; y++)
    {
        if (loaded_map[0][y] != WALL_VALUE || loaded_map[MAP_WIDTH - 1][y] != WALL_VALUE)
            return false;
    }

    int player_cell_x = (int)player_pos[0];
    int player_cell_y = (int)player_pos[1];

    if (player_cell_x >= 0 && player_cell_x < MAP_WIDTH &&
        player_cell_y >= 0 && player_cell_y < MAP_HEIGHT &&
        loaded_map[player_cell_x][player_cell_y] != EMPTY_VALUE)
    {
        loaded_map[player_cell_x][player_cell_y] = EMPTY_VALUE;
        printf("Note: Cleared wall at player position (%d, %d)\n", 
            player_cell_x, player_cell_y);
    }

    for (int x = 0; x < MAP_WIDTH; x++)
        for (int y = 0; y < MAP_HEIGHT; y++)
            world_map[x][y] = loaded_map[x][y];

    return true;
}

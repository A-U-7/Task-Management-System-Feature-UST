package com.techie_amit.mapper;

import com.techie_amit.config.CentralMapperConfig;
import com.techie_amit.dto.TaskDto;
import com.techie_amit.entity.Task;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(config = CentralMapperConfig.class)
public interface TaskMapper {
    
    TaskMapper INSTANCE = Mappers.getMapper(TaskMapper.class);
    
    @Mapping(target = "assigneeId", source = "assigneeId")
    @Mapping(target = "projectId", source = "projectId")
    TaskDto toDto(Task task);
    
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "assignee", ignore = true)
    @Mapping(target = "project", ignore = true)
    @Mapping(target = "comments", ignore = true)
    Task toEntity(TaskDto taskDto);
    
    List<TaskDto> toDtoList(List<Task> tasks);
    List<Task> toEntityList(List<TaskDto> taskDtos);
}

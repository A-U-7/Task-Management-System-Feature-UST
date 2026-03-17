package com.techie_amit.mapper;

import com.techie_amit.config.CentralMapperConfig;
import com.techie_amit.dto.ProjectDto;
import com.techie_amit.entity.Project;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(config = CentralMapperConfig.class)
public interface ProjectMapper {
    
    ProjectMapper INSTANCE = Mappers.getMapper(ProjectMapper.class);
    
    @Mapping(target = "ownerId", source = "ownerId")
    ProjectDto toDto(Project project);
    
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "owner", ignore = true)
    @Mapping(target = "tasks", ignore = true)
    Project toEntity(ProjectDto projectDto);
    
    List<ProjectDto> toDtoList(List<Project> projects);
    List<Project> toEntityList(List<ProjectDto> projectDtos);
}
